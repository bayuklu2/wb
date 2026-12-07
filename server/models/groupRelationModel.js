import db from "../configs/Database.js";
import { DataTypes } from "sequelize";

const GroupRelations = db.define("GroupRelations", {
    groupId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    driverUserId: {
        type: DataTypes.INTEGER,
        allowNull: false   
    },
    therapistUserId: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
})

export default GroupRelations