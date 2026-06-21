const Application = require('../models/Application');
const Activity = require('../models/Activity');

// Helper to log user activity
const logActivity = async (userId, action, company) => {
  try {
    await Activity.create({
      userId,
      action,
      company
    });
  } catch (error) {
    console.error('Failed to log activity:', error);
  }
};

// @desc    Get all applications for logged-in user
// @route   GET /api/applications
// @access  Private
const getApplications = async (req, res) => {
  try {
    let applications = await Application.find({ userId: req.user.id }).sort({ createdAt: -1 });
    
    // Auto-seed mock data if they have 0 applications to make the dashboard look premium immediately!
    if (applications.length === 0) {
      const now = new Date();
      const oneDay = 24 * 60 * 60 * 1000;
      
      const seedApps = [
        {
          userId: req.user.id,
          company: 'Google',
          role: 'Software Engineering Intern',
          location: 'Mountain View, CA',
          jobLink: 'https://careers.google.com/',
          salary: '$55 / hr',
          status: 'Interview',
          appliedDate: new Date(now.getTime() - 5 * oneDay),
          deadline: new Date(now.getTime() + 1 * oneDay),
          notes: 'Prepare for coding rounds. Main focus: Dynamic Programming, Graph Traversals, System design overview.'
        },
        {
          userId: req.user.id,
          company: 'Notion',
          role: 'Product Manager Intern',
          location: 'San Francisco, CA',
          jobLink: 'https://www.notion.so/careers',
          salary: '$45 / hr',
          status: 'Wishlist',
          appliedDate: new Date(now.getTime() - 2 * oneDay),
          deadline: new Date(now.getTime() + 5 * oneDay),
          notes: 'Referred by college senior. Focus on product metrics and case studies.'
        },
        {
          userId: req.user.id,
          company: 'Figma',
          role: 'Associate UX Engineer',
          location: 'Remote',
          jobLink: 'https://www.figma.com/careers',
          salary: 'Entry Level',
          status: 'OA Scheduled',
          appliedDate: new Date(now.getTime() - 8 * oneDay),
          deadline: new Date(now.getTime() + 3 * oneDay),
          notes: 'Complete the portfolio segment. Online design assignment due.'
        },
        {
          userId: req.user.id,
          company: 'Stripe',
          role: 'Backend Developer',
          location: 'Remote',
          jobLink: 'https://stripe.com/jobs',
          salary: '$135,000 / yr',
          status: 'Applied',
          appliedDate: new Date(now.getTime() - 6 * oneDay),
          notes: 'Applied off-campus. Recruiter phone screening completed.'
        },
        {
          userId: req.user.id,
          company: 'Airbnb',
          role: 'Graduate Associate PM',
          location: 'Remote',
          jobLink: 'https://careers.airbnb.com/',
          salary: '$145,000 / yr',
          status: 'Selected',
          appliedDate: new Date(now.getTime() - 15 * oneDay),
          notes: 'OFFER RECEIVED! 🎉 Accepted base compensation package. Starts in August.'
        },
        {
          userId: req.user.id,
          company: 'Vercel',
          role: 'Frontend Software Engineer',
          location: 'Remote',
          jobLink: 'https://vercel.com/careers',
          salary: '$120,000 / yr',
          status: 'Rejected',
          appliedDate: new Date(now.getTime() - 20 * oneDay),
          notes: 'Rejection mail received. Low portfolio match in Next.js features.'
        }
      ];

      await Application.insertMany(seedApps);
      
      const seedActivities = [
        { userId: req.user.id, action: 'Applied to Airbnb as Graduate Associate PM', company: 'Airbnb', timestamp: new Date(now.getTime() - 15 * oneDay) },
        { userId: req.user.id, action: 'Moved Airbnb status to Selected', company: 'Airbnb', timestamp: new Date(now.getTime() - 10 * oneDay) },
        { userId: req.user.id, action: 'Applied to Vercel as Frontend Software Engineer', company: 'Vercel', timestamp: new Date(now.getTime() - 20 * oneDay) },
        { userId: req.user.id, action: 'Moved Vercel status to Rejected', company: 'Vercel', timestamp: new Date(now.getTime() - 12 * oneDay) },
        { userId: req.user.id, action: 'Applied to Stripe as Backend Developer', company: 'Stripe', timestamp: new Date(now.getTime() - 6 * oneDay) },
        { userId: req.user.id, action: 'Applied to Figma as Associate UX Engineer', company: 'Figma', timestamp: new Date(now.getTime() - 8 * oneDay) },
        { userId: req.user.id, action: 'Moved Figma status to OA Scheduled', company: 'Figma', timestamp: new Date(now.getTime() - 7 * oneDay) },
        { userId: req.user.id, action: 'Applied to Google as Software Engineering Intern', company: 'Google', timestamp: new Date(now.getTime() - 5 * oneDay) },
        { userId: req.user.id, action: 'Moved Google status to Interview', company: 'Google', timestamp: new Date(now.getTime() - 2 * oneDay) },
      ];

      await Activity.insertMany(seedActivities);
      
      // Re-query applications
      applications = await Application.find({ userId: req.user.id }).sort({ createdAt: -1 });
    }

    // Fetch user activities to display on dashboard
    const activities = await Activity.find({ userId: req.user.id }).sort({ timestamp: -1 }).limit(10);
    
    res.status(200).json({
      success: true,
      count: applications.length,
      data: applications,
      activities: activities
    });
  } catch (error) {
    console.error('Fetch applications error:', error);
    res.status(500).json({ success: false, message: 'Server error fetching applications' });
  }
};

// @desc    Create a new application
// @route   POST /api/applications
// @access  Private
const createApplication = async (req, res) => {
  try {
    const { company, role, location, jobLink, salary, status, deadline, notes, appliedDate } = req.body;

    if (!company || !role) {
      return res.status(400).json({ success: false, message: 'Please add company and role' });
    }

    const application = await Application.create({
      userId: req.user.id,
      company,
      role,
      location,
      jobLink,
      salary,
      status: status || 'Wishlist',
      deadline,
      notes,
      appliedDate: appliedDate || Date.now()
    });

    // Log Activity
    await logActivity(req.user.id, `Applied to ${company} as a ${role}`, company);

    res.status(201).json({
      success: true,
      data: application
    });
  } catch (error) {
    console.error('Create application error:', error);
    res.status(500).json({ success: false, message: 'Server error creating application' });
  }
};

// @desc    Update an application
// @route   PUT /api/applications/:id
// @access  Private
const updateApplication = async (req, res) => {
  try {
    let application = await Application.findById(req.targetId || req.params.id);

    if (!application) {
      return res.status(404).json({ success: false, message: 'Application not found' });
    }

    // Make sure user owns the application
    if (application.userId.toString() !== req.user.id) {
      return res.status(401).json({ success: false, message: 'Not authorized to edit this application' });
    }

    const oldStatus = application.status;
    const { company, role, location, jobLink, salary, status, deadline, notes, appliedDate } = req.body;

    application = await Application.findByIdAndUpdate(
      req.params.id,
      {
        company: company !== undefined ? company : application.company,
        role: role !== undefined ? role : application.role,
        location: location !== undefined ? location : application.location,
        jobLink: jobLink !== undefined ? jobLink : application.jobLink,
        salary: salary !== undefined ? salary : application.salary,
        status: status !== undefined ? status : application.status,
        deadline: deadline !== undefined ? deadline : application.deadline,
        notes: notes !== undefined ? notes : application.notes,
        appliedDate: appliedDate !== undefined ? appliedDate : application.appliedDate
      },
      { new: true, runValidators: true }
    );

    // If status changed, log an activity
    if (status && status !== oldStatus) {
      await logActivity(req.user.id, `Moved ${application.company} status to ${status}`, application.company);
    } else {
      await logActivity(req.user.id, `Updated application for ${application.company}`, application.company);
    }

    res.status(200).json({
      success: true,
      data: application
    });
  } catch (error) {
    console.error('Update application error:', error);
    res.status(500).json({ success: false, message: 'Server error updating application' });
  }
};

// @desc    Delete an application
// @route   DELETE /api/applications/:id
// @access  Private
const deleteApplication = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({ success: false, message: 'Application not found' });
    }

    // Make sure user owns application
    if (application.userId.toString() !== req.user.id) {
      return res.status(401).json({ success: false, message: 'Not authorized to delete this application' });
    }

    await Application.findByIdAndDelete(req.params.id);

    // Log Activity
    await logActivity(req.user.id, `Deleted ${application.company} application`, application.company);

    res.status(200).json({
      success: true,
      message: 'Application removed successfully',
      data: {}
    });
  } catch (error) {
    console.error('Delete application error:', error);
    res.status(500).json({ success: false, message: 'Server error deleting application' });
  }
};

module.exports = {
  getApplications,
  createApplication,
  updateApplication,
  deleteApplication
};
