class Print {
    private rupeeSymbol: string;
    private mywindow: any;
    private signAndseal: string;
    constructor() {
        this.rupeeSymbol = '&#8377';
        this.mywindow = null;
        this.signAndseal = '';
    }

    _getWindow = () => {
        return window.open('', 'PRINT', 'height=600,width=1200');
    }

    _writeDocument = (itemToPrint: any) => {
        this.mywindow.document.write(itemToPrint);
        this.mywindow.document.close(); // necessary for IE >= 10
        this.mywindow.focus(); // necessary for IE >= 10*/

        this.mywindow.print();
        this.mywindow.close();
    }

    _getSignAndseal = () => {
        this.signAndseal = `<div style="right: 0; bottom: 30px;position: absolute;font-weight:bold;"><span>Authorized signature and seal</span></div>`;
        return this.signAndseal;
    }

    feeReceipt = (printableData: any) => {
        this.mywindow = this._getWindow();
        let itemToPrint = null;
        let tableRow:Array<string> = [];
        printableData.feeDetails?.map( (item: any) => {
            tableRow.push(`<tr>
            <td>${item.month}</td>
            <td>${item.due}</td>
            <td>${item.paid}</td>
            <td>${item.sessionYear}</td>
            <td>${item.date}</td>
            <td>${item.total}</td>
            </tr>`)
        }).join('');
        const feeItems =
        `<table style="width:100%">
            <thead style="text-align: left;">
                <tr>
                    <th style="width:15%">Month</th>
                    <th style="width:20%">Previous Balance</th>
                    <th style="width:15%">Paid</th>
                    <th style="width:15%">Session</th>
                    <th style="width:20%">Paid Date</th>
                    <th style="width:15%">Total</th>
                </tr>
            </thead>
            <tbody> ${tableRow}</tbody>
        </table>`;
        itemToPrint = `
        <html>
            <head><title>EduLinka</title></head>
            <body>
                <div style="display: block;position: relative;">
                    <div style="text-align:center;font-weight: bold;">
                        <h2>${printableData?.orgDetails?.name}</h2>
                        <h3>${printableData?.orgDetails?.address}</h3>
                    </div>
                    <hr />
                    <div style="text-align:center;">
                        <h3>Student Details</h3>
                    </div>
                    <div style="margin: 0px 5px; padding:7px;">
                        <div style="display:inline-block;padding:10px;width:80px;">
                                <span>Name:</span>
                        </div>
                        <div style="display:inline-block;padding:10px;width:300px;">
                            <span>${printableData?.firstName} ${printableData?.surName}</span>
                        </div>
                        <div style="display:inline-block;padding:10px;width:80px;">
                            <span>Mobile No:</span>
                        </div>
                        <div style="display:inline-block;padding:10px;width:100px;">
                            <span>${printableData?.mobile}</span>
                        </div>
                    </div>
                    <div style="margin: 0px 5px; padding:7px;">
                        <div style="display:inline-block;padding:10px; width:45px;">
                            <span>Class: </span>
                        </div>
                        <div style="display:inline-block;padding:10px;width:25px;">
                            <span>${printableData?.classStandard}</span>
                        </div>
                        <div style="display:inline-block;padding:10px; width:65px;">
                            <span>Section:</span>
                        </div>
                        <div style="display:inline-block;padding:10px;width:25px;">
                            <span>${printableData?.section}</span>
                        </div>
                        <div style="display:inline-block;padding:10px;width:65px;">
                            <span>Roll No:</span>
                        </div>
                        <div style="display:inline-block;padding:10px;width:65px;">
                            <span>${printableData?.rollNo}</span>
                        </div>
                        <div style="display:inline-block;padding:10px;width:100px;">
                            <span>Fee Frequency:</span>
                        </div>
                        <div style="display:inline-block;padding:10px;width:80px;">
                            <span>${printableData?.feeFrequency}</span>
                        </div>
                    </div>
                    <hr style="margin-top:20px;">
                    <div style="text-align:center;"><h3>Fee Paid Details</h3></div>
                    <div>${feeItems}</div>
                </div>
                ${this._getSignAndseal()}
            </body>
         </html>`
         this._writeDocument(itemToPrint);
    }

    studentDetails = (printableData: any) => {
        this.mywindow = this._getWindow();
        let  itemToPrint = `
        <html>
             <head><title>EduLinka</title></head>
             <body>
                <div style="display: block;position: relative;">
                    <div style="text-align:center;font-weight: bold;">
                        <h2>${printableData.orgDetails.name}</h2>
                        <h3>${printableData.orgDetails.address}</h3>
                    </div>
                    <hr />
                    <div style="text-align:center;">
                        <h3>Student Details</h3>
                    </div>
                    <div style="margin: 0px 5px; padding:7px;">
                        <div style="display:inline-block;padding:10px; width:40px;">
                            <span>Id:</span>
                        </div>
                        <div style="display:inline-block;padding:10px;width:70px;">
                            <span>${printableData.studentId}</span>
                        </div>
                        <div style="display:inline-block;padding:10px;width:90px;">
                            <span>First Name:</span>
                        </div>
                        <div style="display:inline-block;padding:10px;width:90px;">
                            <span>${printableData.firstName}</span>
                        </div>
                        <div style="display:inline-block;padding:10px;width:90px;">
                            <span>Last Name:</span>
                        </div>
                        <div style="display:inline-block;padding:10px;width:90px;">
                            <span>${printableData.surName}</span>
                        </div>
                    </div>
                    <div style="margin: 0px 5px; padding:7px;">
                        <div style="display:inline-block;padding:10px;width:40px;">
                            <span>Class: </span>
                        </div>
                        <div style="display:inline-block;padding:10px;width:50px;">
                            <span>${printableData.classStandard}</span>
                        </div>
                        <div style="display:inline-block;padding:10px;width:40px;">
                            <span>Section:</span>
                        </div>
                        <div style="display:inline-block;padding:10px;width:50px;">
                            <span>${printableData.section}</span>
                        </div>
                        <div style="display:inline-block;padding:10px;width:60px;">
                            <span>Roll No:</span>
                        </div>
                        <div style="display:inline-block;padding:10px;width:30px;">
                            <span>${printableData.rollNo}</span>
                        </div>
                        <div style="display:inline-block;padding:10px;width:60px;">
                            <span>DOB:</span>
                        </div>
                        <div style="display:inline-block;padding:10px;width:100px;">
                            <span>${printableData.dob}</span>
                        </div>
                    </div>
                    <div style="margin: 0px 5px; padding:7px;">
                        <div style="display:inline-block;padding:10px;width:60px;">
                            <span>Email: </span>
                        </div>
                        <div style="display:inline-block;padding:10px;width:300px;">
                            <span>${printableData.email}</span>
                        </div>
                        <div style="display:inline-block;padding:10px;width:60px;">
                            <span>Mobile:</span>
                        </div>
                        <div style="display:inline-block;padding:10px;width:120px;">
                            <span>${printableData.mobile}</span>
                        </div>
                    </div>
                    <div style="margin: 0px 5px; padding:7px;">
                        <div style="display:inline-block;padding:10px;width:90px;">
                            <span>Father Name: </span>
                        </div>
                        <div style="display:inline-block;padding:10px;width:190px;">
                            <span>${printableData.fatherName}</span>
                        </div>
                        <div style="display:inline-block;padding:10px;width:100px;">
                            <span>Mother Name:</span>
                        </div>
                        <div style="display:inline-block;padding:10px;width:120px;">
                            <span>${printableData.motherName}</span>
                        </div>
                    </div>
                    <div style="margin: 0px 5px; padding:7px;">
                        <div style="display:inline-block;padding:10px;width:120px;">
                            <span>Current Address:</span>
                        </div>
                        <div style="display:inline-block;padding:10px;width:150px;">
                            <span>${printableData.currentAddress}</span>
                        </div>
                        <div style="display:inline-block;padding:10px;width:130px;">
                            <span>Permanent Address:</span>
                        </div>
                        <div style="display:inline-block;padding:10px;width:150px;">
                            <span>${printableData.permanentAddress}</span>
                        </div>
                    </div>
                </div>
                ${this._getSignAndseal()}
            </body>
        </html>`
        this._writeDocument(itemToPrint);
    }

    medicines = (printableData: any) => {
        let tableRow:Array<string> = [];

        printableData.medicinesPrescribed.map( (item: any) => {
            tableRow.push(`<tr>
            <td>${item.name}</td>
            <td>${item.diet}</td>
            </tr>`)
        }).join('');
        const medicinesItems =
        `<table style="width:100%">
            <thead style="text-align: left;">
                <tr>
                    <th style="width:60%">Name</th>
                    <th style="width:40%">Time</th>
                </tr>
            </thead>
            <tbody> ${tableRow}</tbody>
        </table>`;

        return medicinesItems;
    }

    
    labTest = (printableData: any) => {
        let tableRow:Array<string> = [];

        printableData.meditalTests.map( (item: any) => {
            tableRow.push(`<tr>
            <td>${item}</td>
            </tr>`)
        }).join('');
        const medicinesItems =
        `<table style="width:100%">
            <thead style="text-align: left;">
                <tr>
                    <th style="width:100%">Name</th>
                </tr>
            </thead>
            <tbody> ${tableRow}</tbody>
        </table>`;

        return medicinesItems;
    }

    priscription = (printableData: any) => {
        this.mywindow = this._getWindow();

        let  itemToPrint = `
        <html>
             <head><title></title></head>
             <body>
                <div style="display: block;position: relative;">
                    <div style="text-align:center;font-weight: bold;">
                        <h2>${printableData.orgDetails.name}</h2>
                        <h3>${printableData.orgDetails.address}</h3>
                        <h3>${printableData.orgDetails.pinCode}</h3>
                    </div>
                    <hr />
                    <div style="">
                    <h3>Dr. ${printableData.doctor.name}</h3>
                    <h4>${printableData.doctor.specialization}</h4>
                    </div>
                    <hr />
                    <div style="text-align:center;">
                        <h3>Prescriptions Details</h3>
                    </div>
                    <hr />
                    <div style="margin: 0px 5px; padding:7px;">
                        <div style="display:inline-block;padding:10px; width:80px;">
                            <span>OPD Id:</span>
                        </div>
                        <div style="display:inline-block;padding:10px;width:70px;">
                            <span>${printableData.patientId}</span>
                        </div>
                        <div style="display:inline-block;padding:10px;width:70px;">
                            <span>Name:</span>
                        </div>
                        <div style="display:inline-block;padding:10px;width:200px;">
                            <span>${printableData.name}</span>
                        </div>
                        <div style="display:inline-block;padding:10px;width:50px;">
                            <span>Date:</span>
                        </div>
                        <div style="display:inline-block;padding:10px;width:80px;">
                            <span>${printableData.date}</span>
                        </div>
                    </div>
                    <div style="margin: 0px 5px; padding:7px;">
                        <div style="display:inline-block;padding:10px;width:100px;">
                            <span>Age: </span>
                        </div>
                        <div style="display:inline-block;padding:10px;width:170px;">
                            <span>${printableData.age}</span>
                        </div>
                        <div style="display:inline-block;padding:10px;width:120px;">
                            <span>Mobile</span>
                        </div>
                        <div style="display:inline-block;padding:10px;width:150px;">
                            <span>${printableData.mobile}</span>
                        </div>
                    </div>
                    <hr>
                    <div style="margin: 0px 5px; padding:7px;">
                        <div style="padding:10px;width:100px;">
                            <span>Symptoms:</span>
                        </div>
                        <div style="display:inline-block;padding:10px;width:300px;">
                            <ol>
                            <li><span>${printableData.healthConcern[0].symptoms}</span></li>
                            <li><span>${printableData.healthConcern[0].complain}</span></li>
                            <li><span>${printableData.healthConcern[0].history}</span></li>
                            </ol>
                        </div>
                    </div>
                    <div>
                        <div style="padding:10px;width:100px;">
                            <span>Medicines:</span>
                        </div>
                        <div style="padding:10px;width: 100%;">
                        ${this.medicines(printableData)}
                        </div>
                    </div>
                    <div>
                        <div style="padding:10px;width:100px;">
                            <span>Lab Test</span>
                        </div>
                        <div style="padding:10px;width: 100%;">
                        ${this.labTest(printableData)}
                        </div>
                    </div>
                </div>
                ${this._getSignAndseal()}
            </body>
        </html>`
        this._writeDocument(itemToPrint);
    }
}

export default new Print();