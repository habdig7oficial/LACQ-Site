
import { error } from "@sveltejs/kit";
import type { PageLoad } from "../../$types";


export const load: PageLoad = async ({ params }: any) => {
    
    try {
        await import(`../../../../src/lib/classes/${params.number}/meta.ts`).then((module)=>{
            console.log(module.default)
         })
    }
    catch (err){
        error(404, "Esta aula não Existe")
    }

    return {
        post: params.number
    };
};
