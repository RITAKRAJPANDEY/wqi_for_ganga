const {findByNormalizedLocation}=require('../repo/findLocation_repo');
const attachStationCodeUsingLocation= async (req,res,next)=>{
     const station = await attachStationCodeUsingLocation(req.normalizedLocation);
     req.station=station;
    next();
}
module.exports=attachStationCodeUsingLocation;