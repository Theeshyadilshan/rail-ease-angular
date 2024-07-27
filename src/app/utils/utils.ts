import { Injectable } from "@angular/core";
import { ToastrService } from "ngx-toastr";
import { Response } from "../types/types";

@Injectable({
    providedIn: 'root'
  })
export class Utils {

    constructor(private toastr: ToastrService){}
    static SERVER_URL='http://localhost:8080'


    showErrorToast(err: any) {
        this.toastr.error(err.error.errors, 'Error');
    }
    showSuccessToast(res: Response<any>) {
        this.toastr.success(res.message, 'Success');
    }
}