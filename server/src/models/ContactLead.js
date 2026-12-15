import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const ContactLead = sequelize.define(
  "ContactLead",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    fullName: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
    workEmail: {
      type: DataTypes.STRING(254),
      allowNull: false,
    },
    phone: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    projectType: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
    message: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
  },
  {
    tableName: "contact_leads",
    timestamps: true,
  }
);

export default ContactLead;
