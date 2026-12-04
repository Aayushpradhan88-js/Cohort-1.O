import sequelize from "../config/connection.js"

const connectionDB = async () => {
    try {
        await sequelize.authenticate()
        console.log("Database connected successfully")

        await sequelize.sync(
            {
                alter: true
            }
        )
        console.log("Database synchronized successfully")
    } catch (error) {
        console.error("Error connecting to the database:", error)
    }
}

export { connectionDB, sequelize }