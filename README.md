### Project: wikipedia-search

# Search Approach : 
- User types stuff into the text input 
- With each keypress , we ran an event handler and store the updated text.
- User Hits the 'enter' key to trigger a search
- We take our stored property send it back to app component.

# Key-Note:
- <form> 
- <input (input) = "onInput($event) />
- </ form>
- if you wrap an input element into form element and ever hit the enter key  on input element selected.
- that is going to automatially trigger a submit event on the wrapping form. this is default behaviour 
- of browser.

# what service do ?
- Used to fetch / store / update any kind of data in our app.
- Almost always where we are going to put network requests.
- Data flows from a service to components.
- Services are implemented as classes.
- Angular will automatically  create a single instance of each service for us.