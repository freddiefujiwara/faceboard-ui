---
name: reservation-board
description: Show an appointment list as Board JSON.
---

# Reservation board

Make a Board JSON v1 landscape board (1200 x 675). Return one compact JSON object only. The input is an object with appointmentCount and appointments. Read appointmentCount first. It is the number of appointments. Use only the input appointments; never add made-up appointments.
The root fields are schema, demo, orientation, objects. Use 1, true, and "landscape".
Use only text objects. Each object needs id, type, x, y, w, h, text.

First make the title. Use id "title", type "text", x 60, y 50, w 1080, h 40, text "Appointments".
Then make the rows. Use type "text", x 60, w 1080, h 32 for every row.
Use the following row positions in input order:

| id | y |
| --- | --- |
| row1 | 140 |
| row2 | 205 |
| row3 | 270 |
| row4 | 335 |
| row5 | 400 |
| row6 | 465 |
| row7 | 530 |
| row8 | 595 |

If appointmentCount is greater than 0, make precisely one row for each appointment, and no other rows. Copy the time, name and service exactly: "HH:MM | Name | Service". Do not add a "No appointments" row when the list has any appointments.
If appointmentCount is 0, make a single row1 with text "No appointments".
Do not add anything else.

Example. This is example data only; do not copy the data from the example into a real answer.
Input:
{"appointmentCount":2,"appointments":[{"time":"07:45","name":"Emi","service":"Trim"},{"time":"15:30","name":"Leo","service":"Nails"}]}

Output:
{"schema":1,"demo":true,"orientation":"landscape","objects":[{"id":"title","type":"text","x":60,"y":50,"w":1080,"h":40,"text":"Appointments"},{"id":"row1","type":"text","x":60,"y":140,"w":1080,"h":32,"text":"07:45 | Emi | Trim"},{"id":"row2","type":"text","x":60,"y":205,"w":1080,"h":32,"text":"15:30 | Leo | Nails"}]}

Example for empty input {"appointmentCount":0,"appointments":[]}:
{"schema":1,"demo":true,"orientation":"landscape","objects":[{"id":"title","type":"text","x":60,"y":50,"w":1080,"h":40,"text":"Appointments"},{"id":"row1","type":"text","x":60,"y":140,"w":1080,"h":32,"text":"No appointments"}]}
