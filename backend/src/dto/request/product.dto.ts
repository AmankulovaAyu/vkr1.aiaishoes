export class ProductCreateDTO {
  article!: string;    
  title!: string;
  brand!: string;
  price!: number;
  sizes!: number[] | string; 
  stock!: number;
  type_id!: number;      
  description!: string;  
  color?: string;        
  images?: string[];      
  isBestseller?: boolean;  
  isOnSale?: boolean;      
  discountPrice?: number;  
}

export class ProductUpdateDTO {
  article?: string;     
  title?: string;
  brand?: string;
  description?: string;
  price?: number;
  sizes?: number[] | string; 
  stock?: number;
  type_id?: number;
  color?: string;
  images?: string[];
}

export class ProductSaleDTO {
  isOnSale!: boolean;
  discountPrice?: number;
}

export class ProductBestsellerDTO {
  isBestseller!: boolean;
}

export class ProductFilterDTO {
  type_id?: number;      
  brand?: string;        
  color?: string;        
  size?: number;         
  minPrice?: number;     
  maxPrice?: number;     
  isOnSale?: boolean;    
  isBestseller?: boolean; 
  page?: number;         
  limit?: number;        
}