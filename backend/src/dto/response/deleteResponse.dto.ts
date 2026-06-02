import {DeleteStatus} from 'src/common/enum/deleteResponse.enum'

export class DeleteResponseDTO{
    entity_id:string
    entity:string
    delete_status:DeleteStatus

    constructor(entity_id:string, entity:string, delete_status:DeleteStatus){
        this.entity_id=entity_id
        this.entity=entity
        this.delete_status=delete_status
    }
}