import db from "../models/index.js"

const cron = require('node-cron');
export const handleCron = async () => {

    cron.schedule('0 0 * * *', async () => {
        console.log("Reset lượt xem hàng ngày...");
        await db.rankView.update({ viewDay: 0 }, { where: {} });
    });

    cron.schedule('0 0 * * 1', async () => {
        console.log("Reset lượt xem hàng tuần...");
        await db.rankView.update({ viewWeek: 0 }, { where: {} });
    });

    cron.schedule('0 0 1 * *', async () => {
        console.log("Reset lượt xem hàng tháng...");
        await db.rankView.update({ viewMonth: 0 }, { where: {} });
    });
}