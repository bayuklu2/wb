import Groups from "../models/groupModel.js";
import GroupRelations from "../models/groupRelationModel.js";

export const createGroup = async(req, res) => {
    const {name, carName, carPlate} = req.body
    if(
        !name ||
        !carName ||
        !carPlate
    ) {
        return res.status(400).json({msg: "All field must be required!"})
    }

    try {
        await Groups.create({
            name: name,
            carName: carName,
            carPlate: carPlate
        })

        return res.status(200).json({msg: "Group created successfully!"})
    } catch (error) {
        console.log(error);
        res.status(500).json({msg: 'Internal Server Error!'});
    }
}

export const createGroupRelation = async(req, res) => {
    const {groupId, driverUserId, therapistUserId} = req.body

    if(
        !groupId ||
        !driverUserId ||
        !therapistUserId
    ) {
        return res.status(400).json({msg: "All field must be required!"})
    }

    try {
     await GroupRelations.create({
        groupId: groupId,
        driverUserId: driverUserId,
        therapistUserId: therapistUserId
     })   
        return res.status(200).json({msg: "Group Relation created successfully!"})
    } catch (error) {
        console.log(error);
        res.status(500).json({msg: 'Internal Server Error!'});
    }
}