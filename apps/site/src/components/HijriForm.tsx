import { ar } from 'dayfold/locales/ar'
import { DateField } from 'dayfold/react/field'
import 'dayfold/field.css'
import { useState } from 'react'

export default function HijriForm() {
  const [date, setDate] = useState<string | null>('2026-02-18')
  const [calendar, setCalendar] = useState('islamic-umalqura')

  return (
    <form lang="ar" dir="rtl" onSubmit={(event) => event.preventDefault()}>
      <label>
        التقويم{' '}
        <select value={calendar} onChange={(event) => setCalendar(event.target.value)}>
          <option value="islamic-umalqura">هجري (أم القرى)</option>
          <option value="gregory">ميلادي</option>
        </select>
      </label>
      <DateField
        key={calendar}
        label="تاريخ الموعد"
        name="appointment"
        locale="ar-SA"
        labels={ar}
        calendar={calendar}
        value={date}
        onValueChange={setDate}
      />
      <output>
        قيمة النموذج: <bdi dir="ltr">{date ?? '—'}</bdi>
      </output>
    </form>
  )
}
