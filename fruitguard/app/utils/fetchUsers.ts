const baseUrl = '/api/users'

export async function fetchUsers(){
  try{
    const res = await fetch(baseUrl);
      if (!res.ok){
         throw new Error("Something went wrong:" + res.statusText);
      }
      return await res.json();

  }catch(error){
    throw new Error('Failed to fetch users:' + (error as Error).message)
  }
  
}

