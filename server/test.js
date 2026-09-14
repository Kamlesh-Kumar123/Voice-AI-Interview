const mongoose = require("mongoose");

const uri = "mongodb://kamleshkumar123y_db_user:<Your Database password>@ac-e7srn76-shard-00-00.xz72dj3.mongodb.net:27017,ac-e7srn76-shard-00-01.xz72dj3.mongodb.net:27017,ac-e7srn76-shard-00-02.xz72dj3.mongodb.net:27017/voice_ai_interview?ssl=true&replicaSet=atlas-xbd61g-shard-0&authSource=admin&appName=Cluster0";

mongoose.connect(uri)
  .then(() => console.log("✅ Connected"))
  .catch(err => console.error(err));
