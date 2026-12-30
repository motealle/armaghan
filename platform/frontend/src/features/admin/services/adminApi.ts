import { requestJson } from '@/features/auth/services/customerSessionApi'
export interface AdminIdentity { name:string; email:string; is_owner?:boolean; password_configured?:boolean }
export interface CustomerBusinessFields {
  contact_name:string|null;contact_email:string|null;phone:string|null;preferred_language:string|null;
  city:string|null;district:string|null;shop_number:string|null;sales_product_group:string|null;
  purchase_volume:string|null;cooperation_type:string|null;sales_type:string|null;pinned:boolean;
}
export const customerBusinessDefaults:CustomerBusinessFields={contact_name:null,contact_email:null,phone:null,preferred_language:null,city:null,district:null,shop_number:null,sales_product_group:null,purchase_volume:null,cooperation_type:null,sales_type:null,pinned:false}
export interface AdminCustomer extends Partial<CustomerBusinessFields> {
  tags:string[]; has_account:boolean; id:number; name:string|null; email:string|null; company_name:string|null; whatsapp:string|null;
  country_code:string|null; country_name:string|null; notes:string|null; priority:number;
  active:boolean; direct_link_enabled:boolean; revision:string;
}
export type CustomerFields=Pick<AdminCustomer,'company_name'|'whatsapp'|'country_code'|'country_name'|'notes'|'priority'|'active'|'direct_link_enabled'>&CustomerBusinessFields
export interface CustomerPage { customers:AdminCustomer[]; page:number; last_page:number; total:number }
export const fetchAdminSession=()=>requestJson<{admin:AdminIdentity}>('/api/admin/session')
export const logoutAdmin=()=>requestJson('/api/admin/logout',{method:'POST',body:'{}'})
export const fetchAdminCustomers=(page=1,search='')=>requestJson<CustomerPage>('/api/admin/customers?page='+page+'&search='+encodeURIComponent(search))
export const createAdminCustomer=(fields:CustomerFields)=>requestJson<{customer:AdminCustomer}>('/api/admin/customers',{method:'POST',body:JSON.stringify(fields)})
export const updateAdminCustomer=(id:number,fields:Partial<CustomerFields>,revision:string)=>requestJson<{customer:AdminCustomer}>('/api/admin/customers/'+id,{method:'PATCH',body:JSON.stringify({...fields,revision})})

export interface AdminMedia { id:number; url:string; thumb_url:string; detail_url:string }
export interface AdminSpecification { id:number; key:string; locked:boolean; labels:{fa:string; ar:string|null; en:string|null; ku:string|null}; value_text?:string|null; values?:{fa:string|null;ar:string|null;en:string|null;ku:string|null} }
export interface ProductFields {
  specifications?:{definition_id:number;value_text:string|null}[];
  subcategory_id:number; code:string; name_fa:string; name_ar:string|null; name_en:string|null; name_ku:string|null;
  availability:'available'|'unavailable'|'made_to_order'; active:boolean; sort_order:number;
}
export interface AdminProduct extends Omit<ProductFields,'specifications'> { tags:string[]; id:number; revision:string; category_code:string; subcategory_code:string; media:AdminMedia[]; specifications:AdminSpecification[] }
export interface AdminSubcategory { id:number; code:string; name:string; category_code:string; category_name:string; active:boolean; schema_revision:string; specifications:AdminSpecification[] }
export interface ProductPage { products:AdminProduct[]; page:number; last_page:number; total:number }
export const fetchProductTaxonomy=()=>requestJson<{subcategories:AdminSubcategory[]}>('/api/admin/product-taxonomy')
export const fetchAdminProducts=(page=1,search='',subcategory='',perPage=25)=>requestJson<ProductPage>('/api/admin/products?page='+page+'&search='+encodeURIComponent(search)+'&subcategory_id='+encodeURIComponent(subcategory)+'&per_page='+perPage)
// An edit is addressed by immutable server ID, never an editable product code.
export const fetchAdminProduct=(id:number)=>requestJson<{product:AdminProduct}>('/api/admin/products/'+id)
export async function resolveCatalogProduct(product:{backendId?:number;code:string},allowMaterialize=false):Promise<AdminProduct|null>{
  if(product.backendId!==undefined)return (await fetchAdminProduct(product.backendId)).product
  if(!allowMaterialize)throw new Error('A product edit requires a persisted server identity.')
  const page=await requestJson<ProductPage>('/api/admin/products?code='+encodeURIComponent(product.code))
  return page.products.find(row=>row.code===product.code)??null
}
export const createAdminProduct=(fields:ProductFields)=>requestJson<{product:AdminProduct}>('/api/admin/products',{method:'POST',body:JSON.stringify(fields)})
export const updateAdminProduct=(id:number,fields:ProductFields,revision:string)=>requestJson<{product:AdminProduct}>('/api/admin/products/'+id,{method:'PATCH',body:JSON.stringify({...fields,revision})})
export function uploadAdminProductImage(product:AdminProduct,file:File){
  const body=new FormData();body.append('image',file);body.append('revision',product.revision)
  return requestJson<{product:AdminProduct}>('/api/admin/products/'+product.id+'/images',{method:'POST',body})
}
export const orderAdminProductImages=(product:AdminProduct,media_ids:number[])=>requestJson<{product:AdminProduct}>('/api/admin/products/'+product.id+'/images/order',{method:'PUT',body:JSON.stringify({revision:product.revision,media_ids})})
export const deleteAdminProductImages=(product:AdminProduct,media_ids:number[])=>requestJson<{product:AdminProduct}>('/api/admin/products/'+product.id+'/images',{method:'DELETE',body:JSON.stringify({revision:product.revision,media_ids})})

export interface AdminUser { tags:string[]; id:number; name:string; email:string; role:'admin'|'customer'; active:boolean; is_owner:boolean; protected:boolean; password_restricted?:boolean; revision:string }
export interface UserPage { users:AdminUser[]; page:number; last_page:number; total:number }
export const fetchAdminUsers=(page=1,search='')=>requestJson<UserPage>('/api/admin/users?page='+page+'&search='+encodeURIComponent(search))
export const createAdminUser=(fields:{name:string;email:string;role:string;active:boolean;password:string;password_confirmation:string;customer_id?:number;customer_revision?:string})=>requestJson<{user:AdminUser}>('/api/admin/users',{method:'POST',body:JSON.stringify(fields)})
export const updateAdminUser=(user:AdminUser,fields:{name:string;role:string;active:boolean})=>requestJson<{user:AdminUser}>('/api/admin/users/'+user.id,{method:'PATCH',body:JSON.stringify({...fields,revision:user.revision})})

export const bulkAdminStatus=(resource:'products'|'customers'|'users',items:{id:number;revision:string}[],active:boolean)=>requestJson<{updated:number}>('/api/admin/bulk-status/'+resource,{method:'POST',body:JSON.stringify({items,active})})

export const saveProductSpecificationSchema=(group:AdminSubcategory,definitions:Array<{id:number|null;key:string;labels:AdminSpecification['labels'];locked:boolean}>)=>requestJson<{subcategories:AdminSubcategory[]}>('/api/admin/product-taxonomy/'+group.id+'/specifications',{method:'PUT',body:JSON.stringify({revision:group.schema_revision,acknowledged:true,definitions})})

export const bulkAdminTags=(resource:'products'|'customers'|'users',items:{id:number;revision:string}[],mode:'add'|'remove'|'replace',tags:string[])=>requestJson<{updated:number}>('/api/admin/bulk-tags/'+resource,{method:'POST',body:JSON.stringify({items,mode,tags})})

export const createCustomerLogin=(customer:AdminCustomer,fields:{name:string;email:string;password:string;password_confirmation:string})=>requestJson<{user:AdminUser}>('/api/admin/customers/'+customer.id+'/account',{method:'POST',body:JSON.stringify({...fields,customer_revision:customer.revision})})

export type AccountResource='users'|'customers'
export interface AccountArchive {id:string;label:string;resource:AccountResource;deleted_at:string}
export interface AccountBackup {archive_id:string;receipt:string;backup:string;backup_sha256:string;filename:string}
export const fetchAccountArchives=(resource:AccountResource)=>requestJson<{archives:AccountArchive[]}>('/api/admin/account-archives/'+resource)
export const prepareAccountBackup=(resource:AccountResource,row:{id:number;revision:string})=>requestJson<AccountBackup>('/api/admin/account-archives/'+resource+'/'+row.id+'/backup',{method:'POST',body:JSON.stringify({revision:row.revision})})
export const deleteBackedUpAccount=(backup:AccountBackup)=>requestJson('/api/admin/account-archives/'+backup.archive_id,{method:'DELETE',body:JSON.stringify({receipt:backup.receipt,backup_sha256:backup.backup_sha256,backup_downloaded:true})})
export const restoreAccountArchive=(id:string)=>requestJson('/api/admin/account-archives/'+id+'/restore',{method:'POST',body:'{}'})
export const importAccountBackup=(backup:string)=>requestJson('/api/admin/account-archives/import',{method:'POST',body:JSON.stringify({backup})})

export const updateProductSpecifications=(product:AdminProduct,locale:'fa'|'ar'|'en'|'ku',specifications:{definition_id:number;value_text:string|null}[])=>requestJson<{product:AdminProduct}>('/api/admin/products/'+product.id+'/specifications',{method:'PATCH',body:JSON.stringify({revision:product.revision,locale,specifications})})

export type ProductOrderGroup='available'|'producible'
export interface OrderedProduct {id:number;code:string;subcategory_code:string;label:string;sort_order:number;thumb_url:string|null}
export interface ProductOrderSnapshot {groups:Record<ProductOrderGroup,{revision:string;products:OrderedProduct[]}>}
export const fetchProductOrder=()=>requestJson<ProductOrderSnapshot>('/api/admin/product-order')
export const saveProductOrder=(group:ProductOrderGroup,revision:string,ids:number[])=>requestJson<ProductOrderSnapshot>('/api/admin/product-order',{method:'PUT',body:JSON.stringify({group,revision,ids})})

export const setAdminUserPassword=(user:AdminUser,password:string,password_confirmation:string)=>requestJson<{user:AdminUser}>('/api/admin/users/'+user.id+'/password',{method:'PUT',body:JSON.stringify({password,password_confirmation,revision:user.revision})})
