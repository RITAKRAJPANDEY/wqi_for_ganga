const locationCheck=(req,res,next)=>{
     const { location } = req.query;
    
      let normalizedLocation;
      
    
      if (!location) {
        return res.status(400).json({
          success: false,
          msg: 'invalid query'
        });
       
      }
    
      normalizedLocation = location.toLowerCase();
      req.normalizedLocation=normalizedLocation;
      next();
}
module.exports=locationCheck;