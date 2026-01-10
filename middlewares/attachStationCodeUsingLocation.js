const {findByNormalizedLocation}=require('../repo/findLocation_repo');
const attachStationCodeUsingLocation=(req,res,next)=>{
     const station=attachStationCodeUsingLocation(req.normalizedLocation);
     req.station=station;
    next();
}
module.exports=attachStationCodeUsingLocation;