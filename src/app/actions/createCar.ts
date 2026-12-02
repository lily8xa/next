'use server'
import {postCar} from "@/servises/api.servise";
import {redirect} from "next/navigation";
import {revalidatePath} from "next/cache";
import carValidator from "@/validators/car.validator";
import {CarType} from "@/models/carType/CarType";

export async function createCar(data:CarType): Promise<void> {
    const {error,value}=carValidator.validate(data);
    if (error) {
        console.log('error', error);
        return;
    }await postCar(value)
    revalidatePath('/cars')
    redirect('/cars')
}
