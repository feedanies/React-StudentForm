import React from 'react'

export default function Info({ student }) {

    if (student === null) {
        return (
            <div className='info-side'>
                <h1>Tələbə məlumatları</h1>
                <h3>Hələ məlumat göndərilməyib</h3>
            </div>
        )
    }

    return (
        <div className='info-side'>
            <h1>Tələbə məlumatları</h1>
            <h2>{student.name} {student.surname}</h2>
            <p><b>Yaş :</b> {student.age}</p>
            <p><b>Qrup :</b> {student.group}</p>
            <p><b>Fakültə :</b> {student.faculty}</p>
            {student.about && <p><b>Haqqında :</b> {student.about}</p>}
        </div>
    )
}
