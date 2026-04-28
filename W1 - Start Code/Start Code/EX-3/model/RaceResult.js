import { Duration } from "./Duration.js";
/**
 * This class handle a single race time for a given particicpant and sport type
 */
export class RaceResult {
     _participant;
     _sport;
     _duration;
       // TODO
     constructor(participant, sport, duration) {
          this._participant = participant;
          this._sport = sport;
          this._duration = duration;
     }
     get participant() {
          return this._participant;
     }
     get sport(){
          return this._sport;
     }
     get duration(){
          return this._duration;
     }
     toJson() {
          return {
               participant_id: this._participant,
               sport: this._sport,
               time: {_totalSeconds: this._duration._totalSeconds}
          };
     }
     static fromObject(obj){
          return new RaceResult(obj.participant_id, obj.sport, Duration.fromObject(obj.time));    
     }
}