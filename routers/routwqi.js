const express=require('express');
const router=express.Router();
const gangaData = require('../data/gangaData.json').stations;
const wqiCalc = require('../middlewares/wqiCalc.js');
const wqi_parameters=require('../services/wqi_parameters.js')
const checkStation = require('../middlewares/getStation.js');
const locationCheck = require('../middlewares/getLocation.js');
const checkS_code = require('../middlewares/getScode.js');
const attachStationCode = require('../middlewares/attachStationCode.js');

/* ===============================
   API: Get WQI by station_code
================================ */
router.get('/',checkS_code,attachStationCode,checkStation,
);
/* ===============================
   API: Search WQI by location
================================ */
router.get('/search',locationCheck, (req,res,next) => {

 
  req.station = gangaData.find(
    s => s.location.toLowerCase().includes(req.normalizedLocation)
  );
  
  next();
},checkStation,(req,res)=>{
  

  const wqi = wqiCalc.calculateWQI(req.station);
  const stats = wqiCalc.getCategory(wqi);

  res.status(200).json({
    success: true,
    wqi_result: wqi,
    data: stats
  });
});



 /*===============================
        API - all wqi detail 
   ===============================*/
   router.get('/detail',checkS_code,(req,res,next)=>{
   
   
    req.station=gangaData.find(t=>t.station_code===req.s_code);
    next();
   }
     , checkStation,
          (req,res)=>{
          const  station =req.station;
          const {parameters,wqi,category}=wqi_parameters(station,wqiCalc)
         res.status(200).json({success:true,data:parameters,status:category,wqi_result:wqi});

   });



module.exports=router;