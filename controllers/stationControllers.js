const gangaData = require('../data/gangaData.json').stations;
const wqiCalc = require('../middlewares/wqiCalc');
const wqi_parameters = require('../services/wqi_parameters');


const allStateStation=(req,res)=>{
     const {state}=req.query;
     let stations = gangaData;
     if(state){
       
     const normalizedState=state.toLowerCase();
      stations=gangaData.filter(t=>t.state.toLowerCase()===normalizedState);                                }                        
     if(stations.length===0){
       return res.status(404).json({success:false,msg:'no station found'});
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
   };

   const fetchStationData= (req,res)=>{
    
   res.status(200).json({success:true,data:req.station})
   }

   const getStationByStateOrLocation=(req, res) => {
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
}
const stationParameters= (req,res)=>{
 const station=req.station;
 
                  const {parameters}=wqi_parameters(station,wqiCalc);
  
  res.status(200).json({success:true,data:parameters})

 }

   module.exports={allStateStation,
              getStationByStateOrLocation,
              fetchStationData,
              stationParameters

   };