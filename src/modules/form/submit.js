import dayjs from "dayjs"

import { scheduleNew } from "../../services/schedule-new.js"

import {schedulesDay} from "../schedules/load.js"

const form = document.querySelector('form')
const clientName = document.getElementById('client')
const selectedDate = document.getElementById('date')

// Data atual para definir o input
const inputToday = dayjs(new Date()).format('YYYY-MM-DD')

// Carrega a data atual lá no formulário
selectedDate.value = inputToday
// Define a data (mín)ima, para não correr o risco de alguém agendar uma data que já passou
selectedDate.min = inputToday

form.onsubmit = async (event) => {
    // Previne a página de recarregar ao enviar.
    event.preventDefault()

    try {
        // Recuperando o nome do cliente
        const name = clientName.value.trim()

        if (!name) {
        return alert('Informe o nome do cliente!')
        }
        
        // Recuperando o horário selecionado
        const hourSelected = document.querySelector('.hour-selected')
    
        if (!hourSelected) {
            return alert('Selecione um horário!')
        }

        // Recupera somente a hora
        const [hour] = hourSelected.innerText.split(":")
        
        //Insere a hora na data
        const when = dayjs(selectedDate.value).add(hour, "hour")
        
        // Gera um ID
        const id = new Date().getTime()

        // Faz um novo agendamento
        scheduleNew({
            name,
            id,
            when,
        })

        // Limpa a tela para um novo agendamento
        await schedulesDay()

        // Limpa o input de nome do cliente
        clientName.value = ""
    } catch (error) {
        alert('Não foi possível realizar o agendamento.')
        console.log(error)
    }
}