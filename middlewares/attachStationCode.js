const { findByStationCode } = require('../repo/findStation_repo')
const attachStationCode=(req,res,next)=>{
    const station=findByStationCode(req.s_code);
     req.station=station;
     next();
    
};
module.exports=attachStationCode;