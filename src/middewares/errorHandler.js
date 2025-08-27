//Centalized error Handling
const errorHandler = (err, req , res, next)=>{
    console.log(err.stack);
    res.status(500).json({
        message : "Something Went Wrong",
        status : 500,
        error : err.message
    });
};

export default errorHandler;