import mongoose from "mongoose"
import {Comment} from "../models/comment.model.js"
import {ApiError} from "../utils/ApiError.js"
import {ApiResponse} from "../utils/ApiResponse.js"
import {asyncHandler} from "../utils/asyncHandler.js"

const getVideoComments = asyncHandler(async(req,res) => {
    const {videoId} = req.params

    if (!mongoose.Types.ObjectId.isValid(videoId)) {
        throw new ApiError(400, "Invalid Video ID");
    }
        const comments = await Comment.aggregate([
            {
                $match:{
                    video: new mongoose.Types.ObjectId(videoId)
                }
            },
            {
                $lookup:{
                from: "users",
                localField: "owner",
                foreignField: "_id",
                as: "owner",                    
                }
            },
            {
                $addFields:{
                owner:{
                $first: "$owner"
            }
         }
    }
 ])
        
        return res
        .status(200)
        .json(
            new ApiResponse(200, comments, "Comment fetched successfully")
        )
})

export {
    getVideoComments
}