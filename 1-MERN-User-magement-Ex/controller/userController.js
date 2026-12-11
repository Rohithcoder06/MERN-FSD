

const logoutController = async (req, res, next) => {
    try{
    await logoutService()
    }
    catch(err)
    {
        next(err)
    }
}