const gangaData=require('../data/gangaData.json').stations;

 exports.findByNormalizedLocation=async (normalizedLocation)=>{
    return gangaData.find(
    s => s.location.toLowerCase().includes(normalizedLocation)
  );
  
 }