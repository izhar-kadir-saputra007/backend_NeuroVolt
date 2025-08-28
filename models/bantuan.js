// models/bantuanModel.js
import { DataTypes } from "sequelize";
import sequelize from "../config/dataBase.js";

const Bantuan = sequelize.define(
  "Bantuan",
  {
    nik: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    nama: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    pendapatan: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    tanggungan: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    pekerjaan: {
      type: DataTypes.STRING,
    },
    pendidikan: {
      type: DataTypes.STRING,
    },
    aset: {
      type: DataTypes.STRING,
    },
    statusRumah: {
      type: DataTypes.STRING,
    },
    kendaraan: {
      type: DataTypes.STRING,
    },
    statusPernikahan: {
      type: DataTypes.STRING,
    },
    kondisiKhusus: {
      type: DataTypes.STRING,
    },
  },
  {
    tableName: "bantuan",
    timestamps: true,
  }
);

export default Bantuan;
