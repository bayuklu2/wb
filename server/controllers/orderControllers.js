import Orders from "../models/orderModel.js";
import OrderTherapists from "../models/orderTherapistModel.js";
import Treatments from "../models/treatmentModel.js";
import dayjs from "dayjs";

export const createOrder = async (req, res) => {
    const {
        treatmentId,
        therapistIds,
        customerId,
        dateToBook,
        startTime,
        isTherapistRequested
    } = req.body;

    if (
        !treatmentId ||
        !Array.isArray(therapistIds) ||
        !customerId ||
        !dateToBook ||
        !startTime
    ) {
        return res.status(400).json({
            msg: "All fields must be required!"
        });
    }

    try {
        // MENCARI TREATMENT
        const treatment = await Treatments.findOne({
            where: { id: treatmentId },
            raw: true
        });

        if (!treatment) {
            return res.status(404).json({
                msg: "Treatment ID not found!"
            });
        }

        // MENENTUKAN HARGA
        let finalPrice = treatment.price;

        // MENGECEK BONUS CUSTOMER
        let isCustomerIsFree = false;

        const lastFiveOrders = await Orders.findAll({
            where: { customerId },
            order: [['createdAt', 'DESC']],
            limit: 5
        });

        const totalPaid = lastFiveOrders.filter(
            order => !order.isFree
        ).length;

        if (totalPaid === 5) {
            isCustomerIsFree = true;
            finalPrice = 0.00;
        }

        // MENENTUKAN ENDTIME
        const endTime = dayjs(`2000-01-01 ${startTime}`)
            .add(treatment.duration, "minute")
            .format("HH:mm:ss");

        // MEMBUAT ORDER
        const orderProcess = await Orders.create({
            treatmentId,
            totalPrice: finalPrice,
            customerId,
            dateToBook,
            startTime,
            endTime,
            isFree: isCustomerIsFree,
            isTherapistRequested,
            status: "upcoming"
        });

        // MEMBUAT RELASI THERAPIST
        await Promise.all(
            therapistIds.map(id =>
                OrderTherapists.create({
                    orderId: orderProcess.id,
                    therapistId: id
                })
            )
        );

        // MENGIRIM RESPONS
        return res.status(200).json({
            msg: "Order created successfully!",
            data: orderProcess
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            msg: "Internal Server Error!"
        });
    }
};
