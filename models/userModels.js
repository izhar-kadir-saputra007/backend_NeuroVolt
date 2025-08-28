import { DataTypes } from "sequelize";
import db from "../config/dataBase.js";

const UserModel = db.define("user", {
    id: { // Primary key
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    alamat: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true, // Pastikan email unik
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    phoneNumber: { // New field
        type: DataTypes.STRING,
        allowNull: true,
    },
    refresh_token: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    role: { // Tambahkan field role
        type: DataTypes.ENUM('admin', 'user'), // Enum untuk role
        defaultValue: 'user', // Default role
    },
    
}, {
    timestamps: true,
    freezeTableName: true
},
);

export default UserModel;
