const express = require('express');
const app = express();
const gangaData = require('./data/gangaData.json').stations;
const wqiCalc = require('./middlewares/wqiCalc');
const logger=require('./middlewares/logger.js');
const checkStation = require('./middlewares/getStation.js');
const locationCheck = require('./middlewares/getLocation.js');
const checkS_code = require('./middlewares/getScode.js');

app.use(express.json());
app.use(express.static('public'));
app.use(logger);
/* ===============================
   API: Get stations by state/location
================================ */
app.get('/api/stations', (req, res) => {
  const { state } = req.query;
  const { location } = req.query;

  let normalizedState;
  let normalizedLocation;

  if (state) {
    normalizedState = state.toLowerCase();
  }

  if (location) {
    normalizedLocation = location.toLowerCase();
  }

  let stations;

  if (!state && !location) {
    return res.status(400).json({
      success: false,
      msg: 'either state or location query parameter is required'
    });
  }

  if (!location) {
    stations = gangaData.filter(
      t => t.state.toLowerCase() === normalizedState
    );
  } else {
    stations = gangaData.filter(
      t => t.location.toLowerCase().includes(normalizedLocation)
    );
  }

  res.status(200).json({
    success: true,
    count: stations.length,
    data: stations
  });
});

/* ===============================
   API: Get WQI by station_code
================================ */
app.get('/api/wqi',checkS_code,(req, res,next) => {
 { 
const station = gangaData.find(
    t => t.station_code === s_code
  )
};
next();}
  ,checkStation,
(req,res)=>{
  const wqi = wqiCalc.calculateWQI(req.station);// req.station as you want to get it from another scope 

  const report = wqiCalc.getCategory(wqi);

  res.status(200).json({
    success: true,
    wqi_result: wqi,
    data: report
  });
});

/* ===============================
   API: Search WQI by location
================================ */
app.get('/api/wqi/search',locationCheck, (req,res,next) => {

 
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

/* ===============================
      API - fetch station data
   ===============================*/
   app.get('/api/stations/:station_code',checkS_code,(req,res,next)=>{
   
    req.station=gangaData.find(t=>t.station_code===req.s_code);
    next();
   },checkStation,
               (req,res)=>{
   res.status(200).json({success:true,data:req.station})
   });
/*================================
    API - get station parameters
  ================================*/
 app.get('/api/stations/:station_code/parameters',(req,res)=>{
  const s_code=req.params.station_code;
  if(!s_code){
    return res.status(400).json({success:false,msg:'wrong station_code'});
  }
  const station=gangaData.find(t=>t.station_code===s_code);
  if(!station){
    return res.status(404).json({success:false,msg:'station not found'});
  }
  const parameters={};
  parameters.ph=wqiCalc.calculateAverage(station.ph_min,station.ph_max);
  parameters.dissolved_oxygen=wqiCalc.calculateAverage(station.dissolved_oxygen_min,station.dissolved_oxygen_max);
  parameters.bod=wqiCalc.calculateAverage(station.bod_min,station.bod_max);
  parameters.nitrate=wqiCalc.calculateAverage(station.nitrate_min,station.nitrate_max);
  parameters.fecal_coliform=wqiCalc.calculateAverage(station.fecal_coliform_min,station.fecal_coliform_max);
  res.status(200).json({success:true,data:parameters})

 });

 /*===============================
        API - all wqi detail 
   ===============================*/
   app.get('/api/wqi/detail',checkS_code,(req,res,next)=>{
   
   
    req.station=gangaData.find(t=>t.station_code===req.s_code);
    next();
   }
     , checkStation,
          (req,res)=>{
          const parameters={};
       parameters.ph=wqiCalc.calculateAverage(req.station.ph_min,req.station.ph_max);
         parameters.dissolved_oxygen=wqiCalc.calculateAverage(req.station.dissolved_oxygen_min,req.station.dissolved_oxygen_max);
         parameters.bod=wqiCalc.calculateAverage(req.station.bod_min,req.station.bod_max);
       parameters.nitrate=wqiCalc.calculateAverage(req.station.nitrate_min,req.station.nitrate_max);
        parameters.fecal_coliform=wqiCalc.calculateAverage(req.station.fecal_coliform_min,req.station.fecal_coliform_max);
       const wqi=wqiCalc.calculateWQI(req.station);
        const category=wqiCalc.getCategory(wqi);
         res.status(200).json({success:true,data:parameters,status:category,wqi_result:wqi});

   });

   /*=============================================
    API - status of all the stations of the state
    ==============================================*/

    app.get('/api/stations/wqi',(req,res)=>{
      const {state}=req.query;
      let stations = gangaData;
      if(state){
        
      const normalizedState=state.toLowerCase();
       stations=gangaData.filter(t=>t.state.toLowerCase()===normalizedState);                                }                        
      if(stations.length===0){
        return res.status(404).json({success:false});
      }
      const result=stations.map(s=>{
        const wqi=wqiCalc.calculateWQI(s);
        const category=wqiCalc.getCategory(wqi);
        return{
          station_code:s.station_code,
          location:s.location,
          state:s.state,
          wqi,
          category,
        }
      });
      res.status(200).json({success:true,data:result})
    });

/* ===============================
            Server start
================================ */
app.listen(5000, () => {
  console.log('Server listening at port 5000');
});
