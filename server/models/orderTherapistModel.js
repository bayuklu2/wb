import db from "../configs/Database.js";
import { DataTypes } from "sequelize";

const OrderTherapists = db.define('OrderTherapists', {
    orderId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    therapistId: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
})

export default OrderTherapists
