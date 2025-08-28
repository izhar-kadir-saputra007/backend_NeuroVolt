import { Sequelize } from "sequelize";

const db = new Sequelize(`bantuan_sosial`, `root`, ``, {
    host: `localhost`,
    dialect: `mysql`,
    logging: false
})

export default db