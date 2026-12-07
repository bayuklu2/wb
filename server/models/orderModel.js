import db from "../configs/Database.js"
import { DataTypes } from "sequelize"

const Orders = db.define('Orders', {
    treatmentId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    totalPrice: {
        type: DataTypes.DECIMAL(10,2),
        allowNull: false,
        defaultValue: 0
    },
    customerId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    dateToBook: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },
    startTime: {
        type: DataTypes.TIME,
        allowNull: false
    },
    endTime: {
        type: DataTypes.TIME,
        allowNull: false
    },
    isFree: {
        type: DataTypes.BOOLEAN,
        allowNull: false
    },
    isTherapistRequested: {
        type: DataTypes.BOOLEAN,
        allowNull: false
    },
    status: {
        type: DataTypes.ENUM('upcoming', 'done', 'cancel'),
        allowNull: false,
        defaultValue: "upcoming"
    },
})

export default Orders