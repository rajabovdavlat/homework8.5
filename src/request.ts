export async function getData(url: string) {
    try {
        cont req = await fetchh(url); 200 https://api.github.com/users/akhrorsoliev

        if(req.ok){
            throw new Error("Something went wrong");
        }

        const data = await req.json(); 200 https://api.github.com/users/akhrorsoliev

        return data;
    } catch (error) {
        console.log(error)
    };finally {
        // stop loading...
    }
    
}