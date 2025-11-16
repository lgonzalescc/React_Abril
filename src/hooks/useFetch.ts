import { useEffect, useState } from "react";
import type { ProductCardProps } from "../types/product";

export function useFetch(){
      const [data, setData] = useState<ProductCardProps[]>([]);
      const [loading, setLoading] = useState<boolean>(true);
      const [error, setError] = useState<Error | null>(null);
    
      useEffect(() => {
        const fetchData = async() => {
          try{
            const response = await fetch("https://fakestoreapi.com/products");
            if(!response.ok){
              throw new Error('algo paso')
            }
            const data = await response.json();
            setData(data);
          } catch (error){
            setError(error instanceof Error ? error: new Error('ocurrio un error'));
          } finally {
            setLoading(false);
          }
        };
        fetchData()
      }, [])
    
    return {data, loading, error};
}