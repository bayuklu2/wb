import db from "../configs/Database.js"
import { DataTypes } from "sequelize"

const Customers = db.define('Customers', {
    address: {
        type: DataTypes.STRING,
        allowNull: false
    },
    typeOfResidence: {
        type: DataTypes.ENUM('apartment', 'villa', 'hotel'),
        allowNull: false
    },
    residenceNumber: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    mobileNumber: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    therapistId: {
        type: DataTypes.INTEGER,
        allowNull: true
    }
})

export default Customers