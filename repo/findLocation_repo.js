const gangaData=require('../data/gangaData.json').stations;

 exports.findByNormalizedLocation=(normalizedLocation)=>{
    return gangaData.find(
    s => s.location.toLowerCase().includes(req.normalizedLocation)
  );
  

 }