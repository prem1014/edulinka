import React, { useState } from 'react';
import InputPage from '../../Shared/Form-Elements/Input';
import classList from '../../../data/classList.json';
import feeFrequency from '../../../data/feeFrequency.json';
import feeStructureType from '../../../data/feeStructureType.json';
import MSSelect from '../../Shared/Form-Elements/DropDown.component';
import { Plus, Minus } from 'lucide-react';
import MSButton from '../../Shared/Form-Elements/Button';
import { useSelector } from 'react-redux';
import * as Uitility from '../../../Shared/Utils/Utility';
import FeeService from '../../../Services/fee/fee.service';

const AddFeeStructure: React.FC<any> = () => {
    const authState = useSelector((state: any) => state.auth);
    const [formData, setFormData] = useState({
        data: {
            classId: {
                type: 'select',
                name: 'classId',
                value: '',
                valid: false,
                touched: false,
                label: 'Select class standard',
                option: [...classList.item],
                validation: {
                    required: true,
                    message: ''
                }
            }
        }
    })

    const [feeStructure, setFeeStructure] = useState([{ feeType: '', value: '', discount: '', name: '', feeFrequency: '' }])

    const onDDLChange = async (value: string, name: string) => {
        let updatedFormData: any = { ...formData };
        updatedFormData.data[name].value = value;
        const query = `orgId=${authState?.user?.orgId}&sessionYear=${Uitility.getSessionYear(new Date())}&classId=${value}`;
        const resp = await FeeService.getFeeStructure(query);
        if(resp.data?.length > 0) setFeeStructure(resp.data[0].feeStructure);
        setFormData(updatedFormData);
    }

    const updateFeeStructure = (value: string, name: string, index: number) => {
        let updatedFeeStructure: Array<any> = [...feeStructure];
        updatedFeeStructure[index][name] = value;
        if(name === 'type') {
            updatedFeeStructure[index].name = feeFrequency.find( (ff) => ff.id === value)?.name;
        }
        setFeeStructure(updatedFeeStructure);
    }

    const add = (i: number) => {
        let updatedFeeStructure = [...feeStructure];
        updatedFeeStructure.push({ feeType: '', value: '', discount: '', name: '', feeFrequency: '' });
        setFeeStructure(updatedFeeStructure);
    }

    const remove = (i: number) => {
        if (feeStructure.length === 0) return;
        let updatedFeeStructure = [...feeStructure];
        updatedFeeStructure.splice(i, 1)
        setFeeStructure(updatedFeeStructure);
    }

    const save =async () => {
        const finalFeeStructure = {
            orgId: authState?.user?.orgId,
            feeStructure: feeStructure,
            classId: formData.data.classId.value,
            date: new Date().getTime(),
            sessionYear: Uitility.getSessionYear(new Date()),
            updatedBy: authState?.user?.userName
        }

        console.log(finalFeeStructure);
        await FeeService.saveFeeStructure(finalFeeStructure);
    }

    return (
        <section className="mx-auto w-full max-w-5xl">
            <div className="mb-6">
                <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">Fee Structure</h2>
                <p className="mt-1 text-sm text-slate-500">Configure fee type, frequency, amount and discount per class standard.</p>
            </div>
            <form className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <div className="grid grid-cols-12 gap-x-5 gap-y-5">
                    <div className="col-span-12">
                        <label className="mb-1.5 block text-sm font-medium text-slate-700">{formData.data.classId.label}</label>
                        <MSSelect
                            options={formData.data.classId.option}
                            label={formData.data.classId.label}
                            value={formData.data.classId.value}
                            onChange={onDDLChange}
                            name={formData.data.classId.name}
                        />
                    </div>
                </div>
                <div className="mt-6 space-y-4">
                    {
                        feeStructure.map((fs: any, i: number) => (
                            <div key={i} className="grid grid-cols-12 items-end gap-x-5 gap-y-4 rounded-xl border border-slate-100 bg-slate-50/60 p-4">
                                <div className="col-span-6 sm:col-span-3 md:col-span-3">
                                    <label className="mb-1.5 block text-sm font-medium text-slate-700">Fee Type</label>
                                    <MSSelect
                                        name={`feeType-${i}`}
                                        label="Fee Type"
                                        options={feeStructureType}
                                        value={fs.feeType}
                                        onChange={(value: string) => updateFeeStructure(value, 'feeType', i)}
                                    />
                                </div>
                                <div className="col-span-6 sm:col-span-3 md:col-span-3">
                                    <label className="mb-1.5 block text-sm font-medium text-slate-700">Fee Frequency</label>
                                    <MSSelect
                                        name={`feeFrequency-${i}`}
                                        label="Fee Frequency"
                                        options={feeFrequency}
                                        value={fs.feeFrequency}
                                        onChange={(value: string) => updateFeeStructure(value, 'feeFrequency', i)}
                                    />
                                </div>
                                <div className="col-span-6 sm:col-span-2 md:col-span-2">
                                    <label className="mb-1.5 block text-sm font-medium text-slate-700">Amount</label>
                                    <InputPage
                                        name={`value-${i}`}
                                        label="Amount"
                                        value={fs.value}
                                        placeholder="Enter Amount"
                                        onChange={(value: string) => updateFeeStructure(value, 'value', i)}
                                    />
                                </div>
                                <div className="col-span-6 sm:col-span-2 md:col-span-2">
                                    <label className="mb-1.5 block text-sm font-medium text-slate-700">Discount</label>
                                    <InputPage
                                        name={`discount-${i}`}
                                        label="Discount"
                                        value={fs.discount}
                                        placeholder="Enter discount"
                                        onChange={(value: string) => updateFeeStructure(value, 'discount', i)}
                                    />
                                </div>
                                <div className="col-span-12 flex items-center justify-center gap-3 sm:col-span-2 md:col-span-2">
                                    <button
                                        type="button"
                                        onClick={() => add(i)}
                                        title="Add fee structure row"
                                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-brand-700 transition hover:bg-brand-100"
                                    >
                                        <Plus className="h-4 w-4" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => remove(i)}
                                        title="Remove fee structure row"
                                        className={
                                            feeStructure.length > 1
                                                ? 'inline-flex h-9 w-9 items-center justify-center rounded-lg bg-rose-50 text-rose-600 transition hover:bg-rose-100'
                                                : 'inline-flex h-9 w-9 cursor-not-allowed items-center justify-center rounded-lg bg-slate-100 text-slate-400'
                                        }
                                    >
                                        <Minus className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        ))
                    }
                </div>
                <div className="mt-8 flex items-center justify-end border-t border-slate-100 pt-6">
                    <MSButton className="btn-primary" text="Save" disabled={!formData.data.classId.value || !feeStructure[0].value} onClick={save} />
                </div>
            </form>
        </section>
    )
}

export default AddFeeStructure;
