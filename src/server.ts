import app from "./app"
import config from "./config"


app.listen(config.port, () => {
  console.log(`vahicle listening on port ${config.port}`)
})
