import ETHWrapper from '../ETH';

export default class PLSWrapper extends ETHWrapper {
    constructor(rpc: string, privateRpc?: string) {
        super('PLS', rpc, privateRpc);
    }
}
