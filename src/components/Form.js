import React from 'react'

export default function Form({
    student,
    onNameChange,
    onSurnameChange,
    onAgeChange,
    onGroupChange,
    onFacultyChange,
    onAboutChange,
    onSubmit
}) {
    return (
        <div className='form-side'>
            <h1>Tələbə formu</h1>

            <form onSubmit={onSubmit}>
                <section>
                    <label>
                        Ad :
                        <input value={student.name} onChange={onNameChange} placeholder='Adınızı daxil edin' />
                    </label>
                </section>

                <section>
                    <label>
                        Soyad :
                        <input value={student.surname} onChange={onSurnameChange} placeholder='Soyadınızı daxil edin' />
                    </label>
                </section>

                <section>
                    <label>
                        Yaş :
                        <input type='number' value={student.age} onChange={onAgeChange} />
                    </label>
                </section>

                <section>
                    <label>
                        Qrup :
                        <input value={student.group} onChange={onGroupChange} />
                    </label>
                </section>

                <section>
                    <label>
                        Fakültə :
                        <select value={student.faculty} onChange={onFacultyChange}>
                            <option value="Biologiya">Biologiya</option>
                            <option value="Kimya">Kimya</option>
                            <option value="Fizika">Fizika</option>
                            <option value="Riyaziyyat">Riyaziyyat</option>
                        </select>
                    </label>
                </section>

                <section>
                    <label>
                        Haqqında :
                        <textarea value={student.about} onChange={onAboutChange} placeholder='Özünüz haqqında yazın'></textarea>
                    </label>
                </section>

                <section>
                    <button type='submit'>Submit</button>
                </section>
            </form>
        </div>
    )
}
