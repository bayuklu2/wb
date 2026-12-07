import Customers from "../models/customerModel.js";

export const createCustomer = async(req, res) => {
    const {address, typeOfResidence, residenceNumber, mobileNumber} = req.body
    if(!address || !typeOfResidence || !residenceNumber) {
        return res.status(400).json({msg: "All field must be required!"})
    }

    try {
        // PASTIKAN TYPE OF RESIDENCE BERUPA (APARTMENT, VILLA, HOTEL)
        const typeOfResidenceList = ['apartment', 'villa', 'hotel']
        if(!typeOfResidenceList.includes(typeOfResidence)){
            return res.status(400).json({msg: "Type Of Residence must be apartment/villa/hotel!"})
        }

        // CEK DUPLICATE    
        if(!mobileNumber == ""){
            const checkIsDuplicate = await Customers.findOne({
                where: {mobileNumber: mobileNumber}
            })
            if(checkIsDuplicate) {
                return res.status(409).json({msg: "Customer with this mobile number already used!"})
            }
        }

        // INPUT CUSTOMER BARU
        await Customers.create({
            address: address,
            typeOfResidence: typeOfResidence,
            residenceNumber: residenceNumber,
            mobileNumber: mobileNumber
        })
        return res.status(200).json({msg: "Customer successfully created!"})
    } catch (error) {
        console.log(error);
        res.status(500).json({msg: 'Internal Server Error!'});
    }
}

export const getCustomers = async(req, res) => {
    try {
     const CustomerList = await Customers.findAll({
        attributes: ['id', 'address', 'typeOfResidence', 'residenceNumber', 'mobileNumber', 'therapistId'],
        raw: true
     })

     return res.status(200).json({data: CustomerList})
    } catch (error) {
        console.log(error);
        res.status(500).json({msg: 'Internal Server Error!'});
    }
}