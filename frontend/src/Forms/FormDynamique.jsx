
import { useForm } from 'react-hook-form';
import {useEffect} from 'react';
export default function FormDynamique({
    fields = [],
    onSubmit,
    submitLabel = 'Enregistrer',
    position,
    initialValues = {}
}) {
    const {
        register,
        handleSubmit,
         setValue,
         reset,
        formState: { errors }
    } = useForm();


useEffect(() => {
    reset(initialValues);
}, [initialValues, reset])


useEffect(() => {
        if(position){
            setValue('latitude', position[0]);
            setValue('longitude', position[1]);
        }
}, [position, setValue])

    return (
        <form onSubmit={handleSubmit(onSubmit)}>

            {fields.map((field) => (

                <div className="form-group" key={field.name}>

                    <label htmlFor={field.name}>
                        {field.label}
                    </label>

                    {field.type === 'select' ? (

                        <select
                            id={field.name}
                            className="form-control"
                            {...register(field.name, field.validation)}
                        >
                            <option value="">
                                {field.placeholder}
                            </option>

                            {field.options?.map(option => (
                                <option
                                    key={option.value}
                                    value={option.value}
                                >
                                    {option.label}
                                </option>
                            ))}
                        </select>

                    ) : field.type === 'textarea' ? (

                        <textarea
                            id={field.name}
                            className="form-control"
                            placeholder={field.placeholder}
                            readOnly={field.readOnly || false}
                            {...register(field.name, field.validation)}
                        />

                    ) : (

                        <input
                            id={field.name}
                            type={field.type}
                            className="form-control"
                            placeholder={field.placeholder}
                            readOnly={field.readOnly || false}
                            {...register(field.name, field.validation)}
                        />

                    )}

                    {errors[field.name] && (
                        <p className="text-danger">
                            {errors[field.name].message}
                        </p>
                    )}

                </div>
            ))}

            <button type="submit" className="btn btn-primary">
                {submitLabel}
            </button>

        </form>
    );
}
