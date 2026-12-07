import db from "../configs/Database.js"
import { DataTypes } from "sequelize"

const Users = db.define('Users', {
    username: {
        type: DataTypes.STRING,
        allowNull: false
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    },
    role: {
        type: DataTypes.ENUM('admin', 'therapist', 'driver'),
        allowNull: false,
        defaultValue: "therapist"
    },
    refreshToken: {
        type: DataTypes.TEXT
    }
})

export default Users