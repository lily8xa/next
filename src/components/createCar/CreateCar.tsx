'use client'
import {createCar} from "@/app/actions/createCar";
import {useForm} from "react-hook-form";
import './CreateCar.css'
import {joiResolver} from "@hookform/resolvers/joi";
import carValidator from "@/validators/car.validator";
import {CarType} from "@/models/carType/CarType";

export const CreateCar= ()=>{
    const {register,handleSubmit,formState:{errors,isSubmitting}}=useForm<CarType>({mode:'all',resolver:joiResolver(carValidator)})
    const onSubmit=async (data:CarType)=>{
        await createCar(data)
    }
    return(
        <div>
            <form className={'form'} onSubmit={handleSubmit(onSubmit)}>
                <input className={'input'} type="text"  placeholder={'Enter Brand'}{...register('brand')}/>
                {errors.brand && (<p className={'error'}>{errors.brand.message}</p>)}
                <input className={'input'} type="number"  placeholder={'year'}{...register('year',{ valueAsNumber: true })}/>
                {errors.year && <p className={'error'}>{errors.year.message}</p>}
                <input className={'input'} type="number" placeholder={'price'}{...register('price',{ valueAsNumber: true })}/>
                {errors.price && <p className={'error'}>{errors.price.message}</p>}
                <button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Adding...' : 'Add Car'}
                </button>
            </form>

        </div>)
}
