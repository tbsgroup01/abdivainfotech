import ContactLead from "../models/ContactLead.js";

export const createContactLead = async (req, res) => {
  const body = req.body || {};
  const fullName = typeof body.fullName === "string" ? body.fullName.trim() : "";
  const workEmail = typeof body.workEmail === "string" ? body.workEmail.trim().toLowerCase() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const projectType = typeof body.projectType === "string" ? body.projectType.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!fullName || !workEmail || !projectType || !message) {
    return res.status(400).json({
      success: false,
      message: "Full name, work email, project category, and project scope are required.",
    });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(workEmail)) {
    return res.status(400).json({ success: false, message: "Please provide a valid work email." });
  }

  if (
    fullName.length > 150 ||
    workEmail.length > 254 ||
    phone.length > 50 ||
    projectType.length > 150 ||
    message.length > 5000
  ) {
    return res.status(400).json({
      success: false,
      message: "One or more fields exceed the allowed length.",
    });
  }

  try {
    const lead = await ContactLead.create({
      fullName,
      workEmail,
      phone: phone || null,
      projectType,
      message,
    });

    return res.status(201).json({
      success: true,
      message: "Project inquiry submitted successfully.",
      data: { id: lead.id },
    });
  } catch (error) {
    console.error("Create contact lead error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to submit your inquiry right now. Please try again.",
    });
  }
};

export const getContactLeads = async (req, res) => {
  const page = Number(req.query.page ?? 1);
  const limit = Number(req.query.limit ?? 10);

  if (!Number.isInteger(page) || page < 1 || !Number.isInteger(limit) || limit < 1 || limit > 100) {
    return res.status(400).json({
      success: false,
      message: "Page must be a positive integer and limit must be between 1 and 100.",
    });
  }

  try {
    const { count, rows } = await ContactLead.findAndCountAll({
      order: [["createdAt", "DESC"], ["id", "DESC"]],
      limit,
      offset: (page - 1) * limit,
      attributes: ["id", "fullName", "workEmail", "phone", "projectType", "message", "createdAt"],
    });

    return res.status(200).json({
      success: true,
      data: rows,
      pagination: {
        page,
        limit,
        total: count,
        totalPages: Math.ceil(count / limit),
      },
    });
  } catch (error) {
    console.error("Get contact leads error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to fetch contact leads.",
    });
  }
};

