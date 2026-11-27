import axios from "axios"
import { GoogleGenAI, VideoGenerationReferenceType } from "@google/genai"

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })

export async function vedioGenerator(prompt : string, imageUrls : string[], outputPath: string){
    const imageBuffers = await Promise.all(imageUrls.map(async (imageUrl)=>{
        const base64Image = await axios
        .get(imageUrl,{
            responseType : "arraybuffer"
        })
        .then((response)=> Buffer.from(response.data, 'binary').toString('base64'))
    
        return{
            imageBytes:{imageBytes: base64Image} ,
            referenceType: VideoGenerationReferenceType.ASSET,
        }
    }))

    let operation = await ai.models.generateVideos({
        model : "veo-3.1-generate-preview",
        prompt : prompt,
        config : {
            durationSeconds : 4,
            referenceImages : imageBuffers,

        },
    });

    //Poll the operation status until the vedio is ready
    while(!operation.done){
        console.log("Waiting for the vedio generation to complete...");
        await new Promise((resolve) => setTimeout(resolve, 10000));
        operation = await ai.operations.getVideosOperation({
            operation : operation,
        });
    }

    const generatedVideo = operation.response?.generatedVideos?.[0]?.video;
    if (!generatedVideo) {
        throw new Error("Video generation completed without a generated video.");
    }

    //Download the video
    ai.files.download({
        file: generatedVideo,
        downloadPath: outputPath,
    });

    console.log("Generated vedio saved to " + outputPath);
}

