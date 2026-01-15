const gangaData=require('../data/gangaData.json').stations;
exports.findByStationCode=async (s_code)=>{
    return gangaData.find(t=>t.station_code===s_code);

};
// so make a fuckig 