const checkStation=(req,res,next)=>{
    
  if (!req.station) {
    return res.status(404).json({
      success: false,
      msg: 'station not found'
    });
  }
  next();
}
module.exports=checkStation;