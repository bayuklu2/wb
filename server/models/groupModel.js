import db from "../configs/Database.js";
import { DataTypes } from "sequelize";

const Groups = db.define('Groups', {
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    carName: {
        type: DataTypes.STRING,
        allowNull: false
    },
    carPlate: {
        type: DataTypes.STRING,
        allowNull: false
    }
})

export default Groups