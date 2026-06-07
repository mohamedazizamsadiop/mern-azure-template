const express = require('express');
const app = express();
app.get('/', (req,res)=>res.send('API running'));
app.listen(process.env.PORT || 5000);
