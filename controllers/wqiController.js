
const wqiByStationCode=(req,res)=>{

    const station=req.station;

  const wqi = wqiCalc.calculateWQI(station);// req.station as you want to get it from another scope 

  const report = wqiCalc.getCategory(wqi);

  res.status(200).json({
    success: true,
    wqi_result: wqi,
    data: report
  });
};

module.exports={};