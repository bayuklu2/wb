import Treatments from "../models/treatmentModel.js";

export const createTreatment = async(req, res) => {
    const {name, price, duration, totalTherapist} = req.body
    if(!name || !price || !duration || !totalTherapist) {
        return res.status(400).json({msg: "All field must be required!"})
    }

    if(!Number.isFinite(price)) {
        return res.status(400).json({msg: "Price must DECIMAL!"})
    }

    try {
        await Treatments.create({
            name: name,
            price: price,
            duration: duration,
            totalTherapist: totalTherapist,
        })

        return res.status(200).json({msg: "Treatment create successfully!"})
    } catch (error) {
        console.log(error);
        res.status(500).json({msg: 'Internal Server Error!'});
    }
}

export const getTreatments = async(req, res) => {
    try {
        const TreatmentList = await Treatments.findAll({
            raw: true
        })

        res.status(200).json({data: [...TreatmentList]})
    } catch (error) {
        console.log(error);
        res.status(500).json({msg: 'Internal Server Error!'});
    }
}