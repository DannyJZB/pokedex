//Toda clase adapter tiene el get
export interface HttpAdapter {
    get<T>(url: string): Promise<T> // url es la url a llamar
}